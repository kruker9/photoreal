//! What a web page cannot do: cast rays with the dedicated cores of the graphics card.
//!
//! This program knows nothing of images or light. The page, through a local connection, creates buffers and textures,
//! gives the triangles, sends programs written in GLSL, runs them and reads the result: see src/render/rtx/link.ts.
//!
//! Started by the desktop application. PHOTOREAL_RTX_KEY is the password of the connection, drawn at each launch; the
//! first line written is `PORT n`. It stops when its standard input closes, so never outlives the application.
//! Exit codes: 2 no key, 3 no graphics card able to cast rays, 4 no local port.
mod gpu;

use serde::Deserialize;
use std::{
    collections::HashMap,
    io::{Read, Write},
    net::{TcpListener, TcpStream},
    sync::{Condvar, Mutex},
    time::Duration,
};
use tungstenite::{
    handshake::server::{ErrorResponse, Request, Response},
    http::StatusCode,
    protocol::WebSocketConfig,
    Message,
};

/// One message of the page: this header in JSON, preceded by its length on four bytes, then the data it speaks of.
#[derive(Deserialize)]
struct Batch {
    id: u32,
    ops: Vec<gpu::Op>,
}

const LARGEST: usize = 1 << 30;
/// Time a page waits for a result before asking again, and the server for a request.
const PATIENCE: Duration = Duration::from_secs(20);

/// Results waiting for the page. They leave by plain HTTP, `GET /key/id`: a browser receives large answers several
/// times faster that way than through a WebSocket, which keeps the order of the messages and the short answers.
#[derive(Default)]
struct Results {
    ready: Mutex<HashMap<u32, Vec<u8>>>,
    news: Condvar,
}

impl Results {
    fn put(&self, id: u32, data: Vec<u8>) {
        let mut ready = self.ready.lock().unwrap();
        // one that nobody came for must not stay for ever
        ready.retain(|&other, _| other + 64 > id && other < id);
        ready.insert(id, data);
        self.news.notify_all();
    }
    /// The page often asks before the result is there.
    fn take(&self, id: u32) -> Option<Vec<u8>> {
        let ready = self.ready.lock().unwrap();
        let (mut ready, _) = self
            .news
            .wait_timeout_while(ready, PATIENCE, |ready| !ready.contains_key(&id))
            .unwrap();
        ready.remove(&id)
    }
    fn clear(&self) {
        self.ready.lock().unwrap().clear();
    }
}

fn answer(gpu: &mut gpu::Gpu, results: &Results, message: &[u8]) -> Result<String, String> {
    let size = message.get(..4).ok_or("message too short")?;
    let size = u32::from_le_bytes(size.try_into().unwrap()) as usize;
    let header = message.get(4..4 + size).ok_or("header too short")?;
    let Batch { id, ops } = serde_json::from_slice(header).map_err(|e| e.to_string())?;
    let status = match gpu.run(ops, &message[4 + size..]) {
        Ok(gpu::Done { data, times }) => {
            if !data.is_empty() {
                results.put(id, data);
            }
            serde_json::json!({ "id": id, "times": times })
        }
        Err(error) => {
            eprintln!("{error}");
            results.put(id, vec![]);
            serde_json::json!({ "id": id, "error": error })
        }
    };
    Ok(status.to_string())
}

/// Only the page of the game, with the right key, may connect.
#[allow(clippy::result_large_err)]
fn welcome(request: &Request, response: Response, key: &str) -> Result<Response, ErrorResponse> {
    let origin = request
        .headers()
        .get("origin")
        .and_then(|v| v.to_str().ok())
        .unwrap_or("");
    if request.uri().path() == format!("/{key}") && origin == GAME {
        return Ok(response);
    }
    let mut refusal = ErrorResponse::new(None);
    *refusal.status_mut() = StatusCode::FORBIDDEN;
    Err(refusal)
}
const GAME: &str = "app://game";

/// The page gives its work here.
fn work(card: &gpu::Card, results: &Results, stream: TcpStream, key: &str) -> Result<(), String> {
    let config = WebSocketConfig::default()
        .max_message_size(Some(LARGEST))
        .max_frame_size(Some(LARGEST))
        .read_buffer_size(1 << 20)
        .write_buffer_size(0);
    let check = |request: &Request, response: Response| welcome(request, response, key);
    let mut socket = tungstenite::accept_hdr_with_config(stream, check, Some(config))
        .map_err(|e| e.to_string())?;
    socket.get_ref().set_read_timeout(None).ok();
    // what a page creates disappears with it
    results.clear();
    let mut gpu = gpu::Gpu::new(card);
    loop {
        match socket.read() {
            Ok(Message::Binary(message)) => {
                let out = answer(&mut gpu, results, &message)?;
                socket
                    .send(Message::Text(out.into()))
                    .map_err(|e| e.to_string())?;
            }
            Ok(Message::Close(_)) => return Ok(()),
            Ok(_) => {}
            Err(e) => return Err(e.to_string()),
        }
    }
}

/// The page fetches its results here, one after the other on the same connection.
fn hand_over(results: &Results, mut stream: TcpStream, key: &str) -> std::io::Result<()> {
    let path = format!("GET /{key}/");
    let mut asked = Vec::new();
    let mut bytes = [0u8; 4096];
    loop {
        let end = loop {
            if let Some(end) = asked.windows(4).position(|w| w == b"\r\n\r\n") {
                break end + 4;
            }
            let n = stream.read(&mut bytes)?;
            if n == 0 || asked.len() > 1 << 16 {
                return Ok(());
            }
            asked.extend(&bytes[..n]);
        };
        let request = String::from_utf8_lossy(&asked[..end]).into_owned();
        asked.drain(..end);
        let id = request
            .strip_prefix(&path)
            .and_then(|rest| rest.split(' ').next()?.parse().ok());
        let from_game = request.lines().any(|line| {
            line.split_once(':')
                .is_some_and(|(k, v)| k.eq_ignore_ascii_case("origin") && v.trim() == GAME)
        });
        let data = id.filter(|_| from_game).and_then(|id| results.take(id));
        let (status, data) = match data {
            Some(data) => ("200 OK", data),
            None => ("404 Not Found", vec![]),
        };
        let head = format!(
            "HTTP/1.1 {status}\r\nContent-Length: {}\r\nContent-Type: application/octet-stream\r\n\
             Cache-Control: no-store\r\nAccess-Control-Allow-Origin: {GAME}\r\n\r\n",
            data.len()
        );
        stream.write_all(head.as_bytes())?;
        stream.write_all(&data)?;
    }
}

/// Tells the two kinds of connections apart by the length of their address, without reading it.
fn serve(card: &gpu::Card, results: &Results, stream: TcpStream, key: &str) -> Result<(), String> {
    stream.set_nodelay(true).ok();
    stream.set_read_timeout(Some(PATIENCE)).ok();
    let work_path = format!("GET /{key} ");
    let mut start = vec![0u8; work_path.len()];
    // the first packet holds the whole request, which is short
    let n = stream.peek(&mut start).map_err(|e| e.to_string())?;
    if start[..n] == *work_path.as_bytes() {
        work(card, results, stream, key)
    } else {
        // a connection the browser no longer uses ends with an error that means nothing
        hand_over(results, stream, key).ok();
        Ok(())
    }
}

fn main() {
    let key = std::env::var("PHOTOREAL_RTX_KEY").unwrap_or_default();
    if key.len() < 16 || !key.bytes().all(|b| b.is_ascii_alphanumeric()) {
        eprintln!("PHOTOREAL_RTX_KEY is missing");
        std::process::exit(2);
    }
    let card = gpu::Card::open().unwrap_or_else(|e| {
        eprintln!("{e}");
        std::process::exit(3)
    });
    let listener = TcpListener::bind(("127.0.0.1", 0)).unwrap_or_else(|e| {
        eprintln!("{e}");
        std::process::exit(4)
    });
    println!("PORT {}", listener.local_addr().unwrap().port());
    std::io::stdout().flush().ok();
    std::thread::spawn(|| {
        let mut bytes = [0u8; 64];
        while matches!(std::io::stdin().read(&mut bytes), Ok(n) if n > 0) {}
        std::process::exit(0);
    });
    let results = Results::default();
    std::thread::scope(|all| {
        for stream in listener.incoming().flatten() {
            all.spawn(|| {
                if let Err(e) = serve(&card, &results, stream, &key) {
                    eprintln!("connection closed: {e}");
                }
            });
        }
    });
}

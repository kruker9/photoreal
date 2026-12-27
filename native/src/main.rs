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
    io::{Read, Write},
    net::{TcpListener, TcpStream},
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

fn answer(gpu: &mut gpu::Gpu, message: &[u8]) -> Result<Vec<u8>, String> {
    let size = message.get(..4).ok_or("message too short")?;
    let size = u32::from_le_bytes(size.try_into().unwrap()) as usize;
    let header = message.get(4..4 + size).ok_or("header too short")?;
    let batch: Batch = serde_json::from_slice(header).map_err(|e| e.to_string())?;
    let result = gpu.run(batch.ops, &message[4 + size..]);
    let (status, data) = match result {
        Ok(gpu::Done { data, times }) => {
            (serde_json::json!({ "id": batch.id, "times": times }), data)
        }
        Err(error) => {
            eprintln!("{error}");
            (
                serde_json::json!({ "id": batch.id, "error": error }),
                vec![],
            )
        }
    };
    let mut status = status.to_string().into_bytes();
    // the data starts on a multiple of 16 bytes: the page reads it in place
    status.resize((status.len() + 4).next_multiple_of(16) - 4, b' ');
    let mut out = Vec::with_capacity(4 + status.len() + data.len());
    out.extend((status.len() as u32).to_le_bytes());
    out.extend(status);
    out.extend(data);
    Ok(out)
}

/// Only the page of the game, with the right key, may connect.
#[allow(clippy::result_large_err)]
fn welcome(request: &Request, response: Response, key: &str) -> Result<Response, ErrorResponse> {
    let origin = request
        .headers()
        .get("origin")
        .and_then(|v| v.to_str().ok())
        .unwrap_or("");
    if request.uri().path() == format!("/{key}") && origin == "app://game" {
        return Ok(response);
    }
    let mut refusal = ErrorResponse::new(None);
    *refusal.status_mut() = StatusCode::FORBIDDEN;
    Err(refusal)
}

fn serve(card: &gpu::Card, stream: TcpStream, key: &str) -> Result<(), String> {
    stream.set_nodelay(true).ok();
    stream.set_read_timeout(Some(Duration::from_secs(5))).ok();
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
    let mut gpu = gpu::Gpu::new(card);
    loop {
        match socket.read() {
            Ok(Message::Binary(message)) => {
                let out = answer(&mut gpu, &message)?;
                socket
                    .send(Message::Binary(out.into()))
                    .map_err(|e| e.to_string())?;
            }
            Ok(Message::Close(_)) => return Ok(()),
            Ok(_) => {}
            Err(e) => return Err(e.to_string()),
        }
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
    for stream in listener.incoming().flatten() {
        if let Err(e) = serve(&card, stream, &key) {
            eprintln!("connection closed: {e}");
        }
    }
}

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Enable CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health():
    return {"status": "ok"}

@app.post("/api/connections")
async def create_connection(conn_data: dict):
    return {"id": "conn_1", **conn_data}

@app.get("/api/connections")
async def list_connections():
    return []

@app.post("/api/queries")
async def save_query(query_data: dict):
    return {"id": "query_1", **query_data}

@app.get("/api/queries")
async def list_queries():
    return []

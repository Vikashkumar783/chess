#!/bin/bash
cd /home/vikash-kumar/chess_clone
python3 -m uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload

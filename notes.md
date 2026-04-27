How to Run the SolarIQ Project

The SolarIQ project consists of three independent layers:
ML Model API (SolarPredictionAPI) – runs the rooftop analysis model
Backend (FastAPI) – handles search, computation, and API orchestration
Frontend (React) – user interface for searching and viewing results
Each layer must be started in the correct order.


🔹 Step 1: Run the Machine Learning Model API

This service runs the solar rooftop prediction / segmentation model and exposes it as an API.

Commands:
cd SolarPredictionAPI
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app:app --reload --port 9000

Expected Output:
Uvicorn running on http://127.0.0.1:9000


✔ The model is now active and ready to process rooftop images.

🔹 Step 2: Run the Backend Server (FastAPI)

Turn the Supabase Table on. - its on ishikagolechha2005@gmail.com

The backend:

Receives search input from the frontend

Fetches rooftop images from the database

Calls the ML Model API

Performs solar cost and savings calculations

Commands:
cd backend
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload

Expected Output:
Uvicorn running on http://127.0.0.1:8000


✔ Backend APIs are now live.

You can verify by opening:

http://127.0.0.1:8000/docs

🔹 Step 3: Run the Frontend Application (React)

The frontend provides:

Location search bar

Rooftop image visualization

Solar analysis results

Commands:
cd .\Frontend\sunspot-advisor\
npm install        # run only once
npm run dev

Expected Output:
Local: http://localhost:8080
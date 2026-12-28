FROM python:3.13-slim
RUN pip install --no-cache-dir "psycopg[binary]==3.3.11"
WORKDIR /app
COPY app.py batches.py ./
COPY versions ./versions
CMD ["python", "app.py"]

FROM python:3.13-slim
WORKDIR /app
RUN pip install --no-cache-dir flask==3.1.3 gunicorn==23.0.0 "psycopg[binary]==3.3.11"
COPY shop/ .
USER 1000
CMD ["gunicorn", "--bind=0.0.0.0:8000", "app:app"]

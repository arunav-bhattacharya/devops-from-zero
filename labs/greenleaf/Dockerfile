FROM python:3.13-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --require-hashes -r requirements.txt \
    --trusted-host host.docker.internal \
    --index-url http://host.docker.internal:8063/simple/
COPY app.py test_app.py .
CMD ["gunicorn", "--bind=0.0.0.0:8000", "app:app"]

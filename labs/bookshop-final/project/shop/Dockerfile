FROM python:3.13-slim
WORKDIR /app
ENV PYTHONUNBUFFERED=1
COPY requirements.txt .
RUN pip install --no-cache-dir --root-user-action=ignore -r requirements.txt
COPY app.py .
ARG VERSION=laptop
ENV VERSION=$VERSION
USER 10001
CMD ["opentelemetry-instrument", "gunicorn", "--bind", "0.0.0.0:8000", "--threads", "8", \
     "--no-control-socket", "app:app"]

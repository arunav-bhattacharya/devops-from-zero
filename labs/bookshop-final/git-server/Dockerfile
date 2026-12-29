# A small Git server for this lab. It stands in for GitHub: no account, no password. Do not use it at work.
FROM python:3.13-slim
RUN apt-get update && apt-get install -y --no-install-recommends git && rm -rf /var/lib/apt/lists/*
COPY server.py /server.py
ENV PYTHONUNBUFFERED=1
CMD ["python", "/server.py"]

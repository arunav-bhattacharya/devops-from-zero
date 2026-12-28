FROM python:3.13-slim
ARG VERSION=dev
ENV VERSION=$VERSION
WORKDIR /app
COPY shop.py pay.py ./
CMD ["python", "shop.py"]

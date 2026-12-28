FROM python:3.13-slim
ARG VERSION=2.0
ENV VERSION=$VERSION
WORKDIR /app
COPY shop.py orders.py page.py ./
CMD ["python", "shop.py"]

FROM postgres:18
RUN install -d -o postgres -g postgres -m 700 /archive /base /restore
COPY tables.sql /docker-entrypoint-initdb.d/
USER postgres

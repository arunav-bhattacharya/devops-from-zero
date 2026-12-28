set client_min_messages = warning;
create table if not exists prices (plant text primary key, euros int not null);
insert into prices values ('olive tree', 89), ('lemon tree', 64), ('lavender', 6), ('rosemary', 4)
    on conflict (plant) do update set euros = excluded.euros;
grant select, update on prices to shop;

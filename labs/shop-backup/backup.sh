#!/bin/bash
cd /srv/backup
rm -f shop.dump
shop-export shop.dump
echo "backup done"

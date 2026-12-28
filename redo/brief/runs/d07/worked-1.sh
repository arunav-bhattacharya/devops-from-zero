#!/bin/bash
cd $REPORT_DIR
book-stock | grep ',0$' > sold-out.csv
echo "list done"

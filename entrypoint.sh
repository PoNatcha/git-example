#!/bin/sh

DB_HOST="${DB_HOST:-db}"
DB_PORT="${DB_PORT:-3306}"

echo "waiting...."
until node -e "require('net').createConnection({host: '$DB_HOST', port: $DB_PORT}).on('connect', () => process.exit(0)).on('error', () => process.exit(1))"; do
  sleep 2
done

echo "MySQL ready"
exec "$@"

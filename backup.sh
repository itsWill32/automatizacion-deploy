#!/bin/bash

# Configuración
CONTAINER_NAME="todo-app-db-1" # Revisa el nombre exacto con 'docker ps'
DB_USER="user"
DB_NAME="todo_db"
DB_PASSWORD="password"
BACKUP_DIR="./backups"
TIMESTAMP=$(date +"%Y-%m-%d_%H-%M-%S")
FILENAME="$BACKUP_DIR/backup-$TIMESTAMP.sql"

# Crear el directorio de backups si no existe
mkdir -p $BACKUP_DIR

# Comando de backup
echo "Creando backup de la base de datos '$DB_NAME'..."
docker exec $CONTAINER_NAME mysqldump --no-tablespaces -u $DB_USER -p$DB_PASSWORD $DB_NAME > $FILENAME

# Comprobar si el backup se creó correctamente
if [ $? -eq 0 ]; then
  echo "Backup creado exitosamente en: $FILENAME"
else
  echo "Error al crear el backup."
  exit 1
fi
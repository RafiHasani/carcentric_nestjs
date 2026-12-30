
FROM node:26-alpine

WORKDIR /app

# Copy dependency definitions
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy project files
COPY . .

# Expose NestJS port
EXPOSE 3000

# Start NestJS in development mode
CMD ["npm", "run", "start:dev"]

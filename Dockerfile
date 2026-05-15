# Use Node.js image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy files
COPY package*.json ./
COPY phase1_backend_server.js ./

# Install dependencies
RUN npm install

# Expose port
EXPOSE 3000

# Start server
CMD ["npm", "start"]

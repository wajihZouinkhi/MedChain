FROM node:20-alpine

WORKDIR /app

# Install git and build tools required for some npm packages
RUN apk add --no-cache git python3 make g++

# Install Truffle globally
RUN npm install -g truffle

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy project files
COPY . .

# Wait for Ganache and run migrations
# We use a simple wait script or just retry logic in the command
CMD ["sh", "-c", "echo 'Waiting for Ganache...' && sleep 10 && truffle migrate --network docker && tail -f /dev/null"]

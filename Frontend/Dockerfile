# Build stage
FROM node:20-alpine AS build
WORKDIR /app

# Build argument for API URL
ARG API_URL=http://localhost:5036/api/auth

# Copy package files
COPY package*.json ./
RUN npm ci

# Copy source
COPY . .

# Replace API URL in environment files
RUN sed -i "s|http://localhost:5036/api/auth|${API_URL}|g" src/environments/environment.ts src/environments/environment.prod.ts

# Build for production
RUN npm run build -- --configuration production

# Production stage with nginx
FROM nginx:alpine
COPY --from=build /app/dist/Frontend/browser /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]


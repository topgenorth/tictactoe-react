# Build the app
FROM node:latest AS builder
WORKDIR /app
COPY package*.json .
RUN npm install-clean 

COPY . .

ENV $(cat .env-temp | xargs)

ARG VITE_GENERATE_SOURCEMAP
ENV VITE_GENERATE_SOURCEMAP=${VITE_GENERATE_SOURCEMAP}

RUN npm run build

# Deploy to nginx
FROM nginx:alpine 
ARG VITE_GENERATE_SOURCEMAP
ENV VITE_GENERATE_SOURCEMAP=${VITE_GENERATE_SOURCEMAP}

ARG VITE_ENVIRONMENT_NAME
ENV VITE_ENVIRONMENT_NAME=${VITE_ENVIRONMENT_NAME}

ARG VITE_APPLICATION_NAME
ENV VITE_APPLICATION_NAME=${VITE_APPLICATION_NAME}

ARG VITE_APPLICATION_VERSION
ENV VITE_APPLICATION_VERSION=${VITE_APPLICATION_VERSION}

ARG PORT=80

EXPOSE ${PORT}

COPY config/app/nginx/nginx.conf /etc/nginx/nginx.conf
COPY config/app/nginx/conf.d/ /etc/nginx/config.d/
COPY config/app/entrypoint.sh /entrypoint.sh
COPY config/app/nginx/init-scripts/ /docker-entrypoint.d/

RUN chmod +x /entrypoint.sh /docker-entrypoint.d/*.sh
WORKDIR /usr/share/nginx/html

COPY --from=builder /app/dist ./
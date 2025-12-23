# React.Dev Tic-Tac-Toe

The React.Dev Tic-Tac-Toe sample

* [Dockerizing a React Vite App for Production with Nginx, manage Environment Variables and Source Maps](https://youtu.be/hTkS2hlpYbw?si=lq4fOg3kOZcuphZ_). 
    * [GitLab repo](https://gitlab.com/codeching/react-vite-dockerizing)


To build:
```bash
docker buildx build --build-arg VITE_GENERATE_SOURCEMAP=false -t tic-tac-toe .
```

To run:
```bash
docker run -e VITE_GENERATE_SOURCEMAP=false -e VITE_ENVIRONMENT_NAME=staging -e VITE_APPLICATION_NAME="Tic-Tac-Toe" -e VITE_APPLICATION_VERSION=0.9 -p 3000:80 tic-tac-toe:latest
```
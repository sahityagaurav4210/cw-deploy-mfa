FROM node:24-alpine

WORKDIR /apps
RUN chown node:node /apps

COPY --chown=node:node package-*.json .
COPY --chown=node:node tsconfig.json .
COPY --chown=node:node src ./src

USER node

RUN npm install \
  && npm run build \
  && rm -rf src tsconfig.json

ARG PORT=11906
ENV PORT=${PORT}

EXPOSE ${PORT}
CMD [ "npm","run","start" ]
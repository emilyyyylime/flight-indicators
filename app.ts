import express from 'express';
import { MongoClient } from 'mongodb'

interface RequestParams {
  altitude: number,
  heading: number,
  attitude: number,
}

function makeParams(query: Record<string, any>): RequestParams | undefined {
  try {
    function sanitise(n: any): number {
      if (typeof(n) !== 'string') {
        throw 0;
      }
      const x = parseInt(n);
      if (isNaN(x)) {
        throw 0;
      }
      return x;
    };
    
    const altitude = sanitise(query.altitude);
    const heading = sanitise(query.heading);
    const attitude = sanitise(query.attitude);
    
    return { altitude, heading, attitude };
  } catch {
    return undefined;    
  }
}

const client = new MongoClient('mongodb://localhost:27017');
await client.connect();
const collection = client.db('DB').collection('received_data');

const app = express();

app.post('/api/post_data', (request, response) => {
  let data: RequestParams | undefined;
  if ((data = makeParams(request.query)) !== undefined) {
    collection.insertOne(request.query);
    console.log('inserted', data);
  } else {
    response.sendStatus(400);
    console.log('bad request', request);
  }
})

const _server = app.listen(3000);

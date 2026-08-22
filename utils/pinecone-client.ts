import { Pinecone } from '@pinecone-database/pinecone';

const pineconeApiKey = process.env.PINECONE_API_KEY;

if (!pineconeApiKey) {
  throw new Error('Pinecone api key var missing');
}

function initPinecone() {
  try {
    return new Pinecone({
      apiKey: pineconeApiKey!,
    });
  } catch (error) {
    console.log('error', error);
    throw new Error('Failed to initialize Pinecone Client');
  }
}

export const pinecone = initPinecone();

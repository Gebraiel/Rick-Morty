import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ApolloClient, HttpLink, InMemoryCache, gql } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import './index.css'
import App from './App'


const httpLink = new HttpLink({
  uri: "/graphql",
});

const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});
createRoot(document.getElementById('root')).render(
  
    <ApolloProvider client={client}>
      <App/>
    </ApolloProvider>

)

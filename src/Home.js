import React from 'react';
import ItemsGrid from './ItemsGrid';
import Greeting from './Greeting';

export default function Home() {
  return (
    <div>
      <Greeting></Greeting>
       <ItemsGrid></ItemsGrid>
    </div>
  );
}

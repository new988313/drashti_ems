import React from 'react';
import { useParams } from 'react-router-dom';
import HandleUser from './HandleUser'; // Import your class component

const HandleUserWrapper = (props) => {
  const { userId: encodedUserId } = useParams();
  return <HandleUser {...props} encodedUserId={encodedUserId} />;
};

export default HandleUserWrapper;

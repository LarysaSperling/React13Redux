import React from 'react';
import styles from './styles.module.css';

const UserItem = ({ user }) => {
  return <li className={styles.item}>{user.name}</li>;
};

export default UserItem;
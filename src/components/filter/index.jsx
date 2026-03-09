import React from 'react';
import { connect } from 'react-redux';
import { setFilter } from '../../redux/actions';
import styles from './styles.module.css';

const Filter = ({ filter, setFilter }) => {
  const handleChange = (event) => {
    setFilter(event.target.value);
  };

  return (
    <div className={styles.wrapper}>
      <input
  type="text"
  placeholder="Search user..."
  value={filter}
  onChange={handleChange}
  className={styles.input}
/>
    </div>
  );
};

const mapStateToProps = (state) => ({
  filter: state.filter,
});

export default connect(mapStateToProps, { setFilter })(Filter);
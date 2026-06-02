import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';

const Filter = ({ filter, setFilter }) => {
  return (
    <div className="d-flex justify-content-center my-3">
        <ButtonGroup aria-label="Basic example">
          <Button 
            variant={filter === 'all' ? 'primary' : 'secondary'} 
            onClick={() => setFilter('all')}
          >
            All
          </Button>
          <Button 
            variant={filter === 'completed' ? 'primary' : 'secondary'} 
            onClick={() => setFilter('completed')}
          >
            Completed
          </Button>
          <Button 
            variant={filter === 'not_completed' ? 'primary' : 'secondary'} 
            onClick={() => setFilter('not_completed')}
          >
            Not Completed
          </Button>
        </ButtonGroup>
    </div>
  )
}

export default Filter
import 'app/styles/common.css'

interface CustomEmptyStateProps {
  title: string | 'Nothing to show'
}

const CustomEmptyState = (props: CustomEmptyStateProps) => {
  return (
    <div 
      className='centered-container'
      style={{
        height: '400px', 
        backgroundColor: '#f0f0f0',
        borderRadius: '1rem',
      }}
      >
      <div 
        className='centered-container'
        style={{ 
          width: '100%', 
          height: '100%', 
          backgroundColor: '#f0f0f0',
          borderRadius: '1rem',
          color: '#666'
        }}
      >
        {props.title}
      </div>
    </div>
  )
}

export default CustomEmptyState;
import { useReducer, useState } from 'react';
import './App.css';
import GenericInput from './GenericInput'; // Import the new generic input component

// Define action types for the form reducer
type Action =
  | { type: 'update_name'; payload: string }
  | { type: 'update_email'; payload: string }
  | { type: 'reset' };

// Define the shape of the form state
interface FormState {
  name: string;
  email: string;
}

// Initial state for the form
const initialState: FormState = {
  name: '',
  email: '',
};

// Reducer function to manage form state
function formReducer(state: FormState, action: Action): FormState {
  switch (action.type) {
    case 'update_name':
      return { ...state, name: action.payload };
    case 'update_email':
      return { ...state, email: action.payload };
    case 'reset':
      return initialState;
    default:
      return state;
  }
}

function App() {
  // Use useReducer to manage form state
  const [state, dispatch] = useReducer(formReducer, initialState);

  // State for validation errors
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  // Type-safe validation function
  const validateForm = () => {
    const newErrors: { name?: string; email?: string } = {};
    if (!state.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!state.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(state.email)) {
      newErrors.email = 'Email address is invalid';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (validateForm()) {
      alert('Form submitted successfully!');
      // Optionally reset the form after successful submission
      // dispatch({ type: 'reset' });
    } else {
      alert('Please correct the errors in the form.');
    }
  };

  return (
    <div className="App dark-theme">
      <h1>User Information Form</h1>
      <form onSubmit={handleSubmit}>
        {/* Generic Input for Name */}
        <GenericInput<string>
          id="name"
          label="Name"
          value={state.name}
          onChange={(value) => dispatch({ type: 'update_name', payload: value })}
          error={errors.name}
          placeholder="Enter your name"
        />

        {/* Generic Input for Email */}
        <GenericInput<string>
          id="email"
          label="Email"
          value={state.email}
          onChange={(value) => dispatch({ type: 'update_email', payload: value })}
          type="email"
          error={errors.email}
          placeholder="Enter your email"
        />

        <button type="submit">Submit</button>
        <button type="button" onClick={() => dispatch({ type: 'reset' })}>
          Reset
        </button>
      </form>

      {/* Live Preview Section */}
      <div className="live-preview">
        <h2>Live Preview</h2>
        <p>Name: {state.name}</p>
        <p>Email: {state.email}</p>
      </div>
    </div>
  );
}

export default App;


const message = React.createElement('div', {id: 'parent'} ,React.createElement('div', {id: 'child'}, React.createElement('h1', {id: 'greeting'}, 
    'Hello from react'), React.createElement('h2', {id: 'greeting2'}, 'Hello from react 2')));
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(message);
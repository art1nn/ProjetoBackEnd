import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Chat from './pages/Chat';
import UserProfile from './pages/UserProfile';
import Bairros from './pages/Bairros';
import Freelances from './pages/Freelances';

export default function App() {
  return (
    <Router>
      <Switch>
        <Route exact path="/" component={Login} />
        <Route path="/home" component={Home} />
        <Route path="/login" component={Login} />
        <Route path="/register" component={Register} />
        <Route path="/chat" component={Chat} />
        <Route path="/profile" component={UserProfile} />
        <Route path="/bairros" component={Bairros} />
        <Route path="/freelances" component={Freelances} />
      </Switch>
    </Router>
  );
}

import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';

const NavigationBar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <Navbar bg="primary" variant="dark" expand="lg" className="mb-4">
            <Container>
                <Navbar.Brand as={Link} to="/">
                    🧠 CITTAA MindBridge
                </Navbar.Brand>
                
                {user && (
                    <>
                        <Navbar.Toggle aria-controls="basic-navbar-nav" />
                        <Navbar.Collapse id="basic-navbar-nav">
                            <Nav className="me-auto">
                                <Nav.Link 
                                    as={Link} 
                                    to="/" 
                                    className={location.pathname === '/' ? 'active' : ''}
                                >
                                    Dashboard
                                </Nav.Link>
                                {user.role === 'SCHOOL' && (
                                    <Nav.Link 
                                        as={Link} 
                                        to="/requirements"
                                        className={location.pathname === '/requirements' ? 'active' : ''}
                                    >
                                        Requirements
                                    </Nav.Link>
                                )}
                                <Nav.Link 
                                    as={Link} 
                                    to="/psychologists"
                                    className={location.pathname === '/psychologists' ? 'active' : ''}
                                >
                                    {user.role === 'SCHOOL' ? 'Find Psychologists' : 'Find Opportunities'}
                                </Nav.Link>
                                <Nav.Link 
                                    as={Link} 
                                    to="/appointments"
                                    className={location.pathname === '/appointments' ? 'active' : ''}
                                >
                                    Appointments
                                </Nav.Link>
                                <Nav.Link 
                                    as={Link} 
                                    to="/profile"
                                    className={location.pathname === '/profile' ? 'active' : ''}
                                >
                                    Profile
                                </Nav.Link>
                            </Nav>
                            <Nav>
                                <span className="navbar-text me-3">
                                    Welcome, {user.role === 'SCHOOL' ? user.profile?.institutionName : user.profile?.name}
                                </span>
                                <Button variant="outline-light" size="sm" onClick={handleLogout}>
                                    Logout
                                </Button>
                            </Nav>
                        </Navbar.Collapse>
                    </>
                )}
            </Container>
        </Navbar>
    );
};
export default NavigationBar;
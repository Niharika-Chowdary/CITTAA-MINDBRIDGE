import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Container, Row, Col, Card, Button, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { requirementsAPI, appointmentsAPI, psychologistsAPI } from '../services/api';

const Dashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, [user]);

    const fetchDashboardData = async () => {
        try {
            if (user.role === 'SCHOOL') {
                const requirements = await requirementsAPI.getBySchool(user.userId);
                const appointments = await appointmentsAPI.getBySchool(user.userId);
                
                setStats({
                    totalRequirements: requirements.data.length,
                    openRequirements: requirements.data.filter(req => req.status === 'OPEN').length,
                    totalAppointments: appointments.data.length,
                    pendingAppointments: appointments.data.filter(app => app.status === 'PENDING').length,
                });
            } else {
                const appointments = await appointmentsAPI.getByPsychologist(user.userId);
                const psychologists = await psychologistsAPI.getById(user.userId);
                
                setStats({
                    totalAppointments: appointments.data.length,
                    pendingAppointments: appointments.data.filter(app => app.status === 'PENDING').length,
                    confirmedAppointments: appointments.data.filter(app => app.status === 'CONFIRMED').length,
                    profileComplete: psychologists.data ? true : false,
                });
            }
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <Container>
                <div className="text-center mt-5">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            </Container>
        );
    }

    return (
        <Container>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2>Welcome to CITTAA MindBridge</h2>
                    <p className="text-muted">
                        {user.role === 'SCHOOL' 
                            ? 'Manage your mental health support needs efficiently'
                            : 'Find opportunities to support educational institutions'
                        }
                    </p>
                </div>
                {user.role === 'SCHOOL' && (
                    <Button as={Link} to="/requirements" variant="primary">
                        Post New Requirement
                    </Button>
                )}
            </div>

            {user.role === 'SCHOOL' ? (
                <Row>
                    <Col md={3} className="mb-4">
                        <Card className="text-white bg-primary">
                            <Card.Body>
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <Card.Title>Requirements</Card.Title>
                                        <h2>{stats.totalRequirements || 0}</h2>
                                        <small>Total Posted</small>
                                    </div>
                                    <div className="display-4">📋</div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={3} className="mb-4">
                        <Card className="text-white bg-success">
                            <Card.Body>
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <Card.Title>Open</Card.Title>
                                        <h2>{stats.openRequirements || 0}</h2>
                                        <small>Active Requirements</small>
                                    </div>
                                    <div className="display-4">🔍</div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={3} className="mb-4">
                        <Card className="text-white bg-info">
                            <Card.Body>
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <Card.Title>Appointments</Card.Title>
                                        <h2>{stats.totalAppointments || 0}</h2>
                                        <small>Total Scheduled</small>
                                    </div>
                                    <div className="display-4">📅</div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={3} className="mb-4">
                        <Card className="text-white bg-warning">
                            <Card.Body>
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <Card.Title>Pending</Card.Title>
                                        <h2>{stats.pendingAppointments || 0}</h2>
                                        <small>Awaiting Response</small>
                                    </div>
                                    <div className="display-4">⏳</div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            ) : (
                <Row>
                    <Col md={3} className="mb-4">
                        <Card className="text-white bg-primary">
                            <Card.Body>
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <Card.Title>Appointments</Card.Title>
                                        <h2>{stats.totalAppointments || 0}</h2>
                                        <small>Total</small>
                                    </div>
                                    <div className="display-4">📅</div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={3} className="mb-4">
                        <Card className="text-white bg-warning">
                            <Card.Body>
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <Card.Title>Pending</Card.Title>
                                        <h2>{stats.pendingAppointments || 0}</h2>
                                        <small>Requests</small>
                                    </div>
                                    <div className="display-4">⏳</div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={3} className="mb-4">
                        <Card className="text-white bg-success">
                            <Card.Body>
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <Card.Title>Confirmed</Card.Title>
                                        <h2>{stats.confirmedAppointments || 0}</h2>
                                        <small>Sessions</small>
                                    </div>
                                    <div className="display-4">✅</div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={3} className="mb-4">
                        <Card className="text-white bg-info">
                            <Card.Body>
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <Card.Title>Profile</Card.Title>
                                        <h2>{stats.profileComplete ? 'Complete' : 'Incomplete'}</h2>
                                        <small>Status</small>
                                    </div>
                                    <div className="display-4">👤</div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            )}

            <Row className="mt-4">
                <Col md={6}>
                    <Card>
                        <Card.Body>
                            <Card.Title>Quick Actions</Card.Title>
                            <div className="d-grid gap-2">
                                {user.role === 'SCHOOL' ? (
                                    <>
                                        <Button as={Link} to="/requirements" variant="outline-primary">
                                            Manage Requirements
                                        </Button>
                                        <Button as={Link} to="/psychologists" variant="outline-success">
                                            Find Psychologists
                                        </Button>
                                        <Button as={Link} to="/appointments" variant="outline-info">
                                            View Appointments
                                        </Button>
                                    </>
                                ) : (
                                    <>
                                        <Button as={Link} to="/psychologists" variant="outline-primary">
                                            Browse Opportunities
                                        </Button>
                                        <Button as={Link} to="/appointments" variant="outline-success">
                                            Manage Appointments
                                        </Button>
                                        <Button as={Link} to="/profile" variant="outline-info">
                                            Update Profile
                                        </Button>
                                    </>
                                )}
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={6}>
                    <Card>
                        <Card.Body>
                            <Card.Title>Recent Activity</Card.Title>
                            <Alert variant="info">
                                Welcome to CITTAA MindBridge! {user.role === 'SCHOOL' 
                                    ? 'Start by posting your mental health support requirements.'
                                    : 'Browse available opportunities and connect with schools.'
                                }
                            </Alert>
                            <div className="text-muted small">
                                <p>• Your account is active and ready to use</p>
                                <p>• Explore the platform features</p>
                                <p>• Contact support if you need assistance</p>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Dashboard;

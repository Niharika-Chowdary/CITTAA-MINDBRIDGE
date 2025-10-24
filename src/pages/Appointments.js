import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Container, Row, Col, Card, Button, Badge, Alert, Modal, Form } from 'react-bootstrap';
import { appointmentsAPI } from '../services/api';

const Appointments = () => {
    const { user } = useAuth();
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [showStatusModal, setShowStatusModal] = useState(false);

    useEffect(() => {
        fetchAppointments();
    }, [user]);

    const fetchAppointments = async () => {
        try {
            let response;
            if (user.role === 'SCHOOL') {
                response = await appointmentsAPI.getBySchool(user.userId);
            } else {
                response = await appointmentsAPI.getByPsychologist(user.userId);
            }
            setAppointments(response.data);
        } catch (error) {
            console.error('Error fetching appointments:', error);
            setError('Failed to load appointments');
        } finally {
            setLoading(false);
        }
    };

    const updateAppointmentStatus = async (appointmentId, status) => {
        try {
            await appointmentsAPI.updateStatus(appointmentId, status);
            fetchAppointments();
            setShowStatusModal(false);
            setSelectedAppointment(null);
        } catch (error) {
            setError('Failed to update appointment status');
        }
    };

    const getStatusVariant = (status) => {
        switch (status) {
            case 'PENDING': return 'warning';
            case 'CONFIRMED': return 'success';
            case 'COMPLETED': return 'info';
            case 'CANCELLED': return 'danger';
            default: return 'secondary';
        }
    };

    const openStatusModal = (appointment) => {
        setSelectedAppointment(appointment);
        setShowStatusModal(true);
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
                    <h2>Appointments</h2>
                    <p className="text-muted">Manage your scheduled sessions and requests</p>
                </div>
            </div>

            {error && <Alert variant="danger">{error}</Alert>}

            {/* Appointments List */}
            <Row>
                {appointments.map(appointment => (
                    <Col md={6} lg={4} key={appointment.id} className="mb-4">
                        <Card>
                            <Card.Body>
                                <div className="d-flex justify-content-between align-items-start mb-3">
                                    <Card.Title className="h6">
                                        {user.role === 'SCHOOL' ? 'With Psychologist' : 'With School'}
                                    </Card.Title>
                                    <Badge bg={getStatusVariant(appointment.status)}>
                                        {appointment.status}
                                    </Badge>
                                </div>

                                <div className="mb-2">
                                    <strong>Date & Time:</strong>{' '}
                                    <span className="text-muted">
                                        {new Date(appointment.dateTime).toLocaleString()}
                                    </span>
                                </div>

                                <div className="mb-2">
                                    <strong>Duration:</strong>{' '}
                                    <span className="text-muted">{appointment.duration} minutes</span>
                                </div>

                                {appointment.notes && (
                                    <div className="mb-3">
                                        <strong>Notes:</strong>{' '}
                                        <span className="text-muted small">{appointment.notes}</span>
                                    </div>
                                )}

                                <div className="mb-3">
                                    <small className="text-muted">
                                        Created: {new Date(appointment.createdAt).toLocaleDateString()}
                                    </small>
                                </div>

                                {user.role === 'PSYCHOLOGIST' && appointment.status === 'PENDING' && (
                                    <div className="d-flex gap-2">
                                        <Button 
                                            size="sm" 
                                            variant="success"
                                            onClick={() => updateAppointmentStatus(appointment.id, 'CONFIRMED')}
                                        >
                                            Accept
                                        </Button>
                                        <Button 
                                            size="sm" 
                                            variant="danger"
                                            onClick={() => updateAppointmentStatus(appointment.id, 'CANCELLED')}
                                        >
                                            Decline
                                        </Button>
                                    </div>
                                )}

                                {user.role === 'SCHOOL' && appointment.status === 'PENDING' && (
                                    <Button 
                                        size="sm" 
                                        variant="outline-secondary"
                                        onClick={() => openStatusModal(appointment)}
                                    >
                                        Update Status
                                    </Button>
                                )}

                                {appointment.status === 'CONFIRMED' && (
                                    <div className="d-flex gap-2">
                                        <Button 
                                            size="sm" 
                                            variant="outline-success"
                                            onClick={() => updateAppointmentStatus(appointment.id, 'COMPLETED')}
                                        >
                                            Mark Completed
                                        </Button>
                                        <Button 
                                            size="sm" 
                                            variant="outline-danger"
                                            onClick={() => updateAppointmentStatus(appointment.id, 'CANCELLED')}
                                        >
                                            Cancel
                                        </Button>
                                    </div>
                                )}
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

            {appointments.length === 0 && (
                <Card>
                    <Card.Body className="text-center py-5">
                        <h5>No Appointments</h5>
                        <p className="text-muted">
                            {user.role === 'SCHOOL' 
                                ? 'You haven\'t scheduled any appointments yet. Start by finding psychologists.'
                                : 'You don\'t have any appointment requests yet.'
                            }
                        </p>
                        {user.role === 'SCHOOL' && (
                            <Button href="/psychologists" variant="primary">
                                Find Psychologists
                            </Button>
                        )}
                    </Card.Body>
                </Card>
            )}

            {/* Status Update Modal */}
            <Modal show={showStatusModal} onHide={() => setShowStatusModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Update Appointment Status</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {selectedAppointment && (
                        <div className="d-grid gap-2">
                            <Button 
                                variant="success"
                                onClick={() => updateAppointmentStatus(selectedAppointment.id, 'CONFIRMED')}
                            >
                                Confirm Appointment
                            </Button>
                            <Button 
                                variant="warning"
                                onClick={() => updateAppointmentStatus(selectedAppointment.id, 'PENDING')}
                            >
                                Keep as Pending
                            </Button>
                            <Button 
                                variant="danger"
                                onClick={() => updateAppointmentStatus(selectedAppointment.id, 'CANCELLED')}
                            >
                                Cancel Appointment
                            </Button>
                            <Button 
                                variant="info"
                                onClick={() => updateAppointmentStatus(selectedAppointment.id, 'COMPLETED')}
                            >
                                Mark as Completed
                            </Button>
                        </div>
                    )}
                </Modal.Body>
            </Modal>
        </Container>
    );
};

export default Appointments;

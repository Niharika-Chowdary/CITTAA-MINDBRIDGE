import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Container, Row, Col, Card, Button, Form, Modal, Alert, Badge } from 'react-bootstrap';
import { psychologistsAPI, appointmentsAPI, matchingAPI } from '../services/api';

const Psychologists = () => {
    const { user } = useAuth();
    const [psychologists, setPsychologists] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [showAppointmentModal, setShowAppointmentModal] = useState(false);
    const [selectedPsychologist, setSelectedPsychologist] = useState(null);
    
    const [filters, setFilters] = useState({
        location: '',
        specializations: '',
        availability: '',
        search: ''
    });

    const [appointmentData, setAppointmentData] = useState({
        dateTime: '',
        duration: 60,
        notes: ''
    });

    useEffect(() => {
        fetchPsychologists();
    }, []);

    const fetchPsychologists = async (filterParams = {}) => {
        setLoading(true);
        try {
            const response = await matchingAPI.getPsychologists(filterParams);
            setPsychologists(response.data);
        } catch (error) {
            console.error('Error fetching psychologists:', error);
            setError('Failed to load psychologists');
        } finally {
            setLoading(false);
        }
    };

    const handleFilter = () => {
        const filterParams = {};
        if (filters.location) filterParams.location = filters.location;
        if (filters.specializations) filterParams.specializations = filters.specializations.split(',').map(s => s.trim());
        if (filters.availability) filterParams.availability = filters.availability;
        if (filters.search) filterParams.search = filters.search;
        
        fetchPsychologists(filterParams);
    };

    const handleFilterChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value
        });
    };

    const requestAppointment = (psychologist) => {
        setSelectedPsychologist(psychologist);
        setShowAppointmentModal(true);
    };

    const handleAppointmentSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        try {
            await appointmentsAPI.create({
                schoolId: user.userId,
                psychologistId: selectedPsychologist.id,
                dateTime: appointmentData.dateTime,
                duration: appointmentData.duration,
                notes: appointmentData.notes,
                status: 'PENDING'
            });
            
            setShowAppointmentModal(false);
            setSelectedPsychologist(null);
            setAppointmentData({ dateTime: '', duration: 60, notes: '' });
            alert('Appointment request sent successfully!');
        } catch (error) {
            setError('Failed to request appointment: ' + (error.response?.data?.message || error.message));
        } finally {
            setLoading(false);
        }
    };

    const resetFilters = () => {
        setFilters({ location: '', specializations: '', availability: '', search: '' });
        fetchPsychologists();
    };

    return (
        <Container>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2>
                        {user.role === 'SCHOOL' ? 'Find Psychologists' : 'Browse Opportunities'}
                    </h2>
                    <p className="text-muted">
                        {user.role === 'SCHOOL' 
                            ? 'Connect with qualified mental health professionals'
                            : 'Find schools that need your expertise'
                        }
                    </p>
                </div>
            </div>

            {error && <Alert variant="danger">{error}</Alert>}

            {/* Filters */}
            <Card className="mb-4">
                <Card.Body>
                    <h5 className="card-title">Search Filters</h5>
                    <Row>
                        <Col md={3}>
                            <Form.Group className="mb-3">
                                <Form.Label>Location</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="location"
                                    value={filters.location}
                                    onChange={handleFilterChange}
                                    placeholder="Enter location"
                                />
                            </Form.Group>
                        </Col>
                        <Col md={3}>
                            <Form.Group className="mb-3">
                                <Form.Label>Specializations</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="specializations"
                                    value={filters.specializations}
                                    onChange={handleFilterChange}
                                    placeholder="e.g., Child Psychology, CBT"
                                />
                            </Form.Group>
                        </Col>
                        <Col md={3}>
                            <Form.Group className="mb-3">
                                <Form.Label>Availability</Form.Label>
                                <Form.Select
                                    name="availability"
                                    value={filters.availability}
                                    onChange={handleFilterChange}
                                >
                                    <option value="">Any</option>
                                    <option value="FULL_TIME">Full Time</option>
                                    <option value="PART_TIME">Part Time</option>
                                    <option value="FLEXIBLE">Flexible</option>
                                </Form.Select>
                            </Form.Group>
                        </Col>
                        <Col md={3}>
                            <Form.Group className="mb-3">
                                <Form.Label>Search</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="search"
                                    value={filters.search}
                                    onChange={handleFilterChange}
                                    placeholder="Search by name or qualifications"
                                />
                            </Form.Group>
                        </Col>
                    </Row>
                    <div className="d-flex gap-2">
                        <Button onClick={handleFilter} variant="primary">
                            Apply Filters
                        </Button>
                        <Button onClick={resetFilters} variant="outline-secondary">
                            Reset
                        </Button>
                    </div>
                </Card.Body>
            </Card>

            {/* Psychologists List */}
            {loading ? (
                <div className="text-center mt-5">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : (
                <Row>
                    {psychologists.map(psych => (
                        <Col md={6} lg={4} key={psych.id} className="mb-4">
                            <Card className="h-100">
                                <Card.Body>
                                    <div className="d-flex justify-content-between align-items-start mb-3">
                                        <Card.Title className="h5">{psych.name}</Card.Title>
                                        <Badge bg="info">{psych.availability}</Badge>
                                    </div>
                                    
                                    <Card.Text className="text-muted small mb-2">
                                        {psych.qualifications}
                                    </Card.Text>
                                    
                                    <div className="mb-2">
                                        <strong>Specializations:</strong>
                                        <div>
                                            {psych.specializations?.map((spec, index) => (
                                                <Badge key={index} bg="light" text="dark" className="me-1 mb-1">
                                                    {spec}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                    
                                    <div className="mb-2">
                                        <strong>Location:</strong> {psych.location}
                                    </div>
                                    
                                    <div className="mb-2">
                                        <strong>Experience:</strong> {psych.experience}
                                    </div>
                                    
                                    <div className="mb-3">
                                        <strong>Rate:</strong> ₹{psych.hourlyRate}/hour
                                    </div>

                                    {psych.bio && (
                                        <Card.Text className="small text-muted mb-3">
                                            {psych.bio.length > 100 
                                                ? `${psych.bio.substring(0, 100)}...` 
                                                : psych.bio
                                            }
                                        </Card.Text>
                                    )}

                                    {user.role === 'SCHOOL' && (
                                        <Button 
                                            variant="primary" 
                                            size="sm"
                                            onClick={() => requestAppointment(psych)}
                                        >
                                            Request Appointment
                                        </Button>
                                    )}
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            )}

            {psychologists.length === 0 && !loading && (
                <Card>
                    <Card.Body className="text-center py-5">
                        <h5>No Psychologists Found</h5>
                        <p className="text-muted">
                            Try adjusting your search filters or check back later for new profiles.
                        </p>
                    </Card.Body>
                </Card>
            )}

            {/* Appointment Request Modal */}
            <Modal show={showAppointmentModal} onHide={() => setShowAppointmentModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Request Appointment</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleAppointmentSubmit}>
                    <Modal.Body>
                        {selectedPsychologist && (
                            <div className="mb-3">
                                <strong>With:</strong> {selectedPsychologist.name}
                                <br />
                                <strong>Qualifications:</strong> {selectedPsychologist.qualifications}
                            </div>
                        )}
                        
                        <Form.Group className="mb-3">
                            <Form.Label>Preferred Date & Time *</Form.Label>
                            <Form.Control
                                type="datetime-local"
                                name="dateTime"
                                value={appointmentData.dateTime}
                                onChange={(e) => setAppointmentData({...appointmentData, dateTime: e.target.value})}
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Duration (minutes) *</Form.Label>
                            <Form.Select
                                name="duration"
                                value={appointmentData.duration}
                                onChange={(e) => setAppointmentData({...appointmentData, duration: parseInt(e.target.value)})}
                            >
                                <option value={30}>30 minutes</option>
                                <option value={60}>60 minutes</option>
                                <option value={90}>90 minutes</option>
                                <option value={120}>120 minutes</option>
                            </Form.Select>
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Additional Notes</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                name="notes"
                                value={appointmentData.notes}
                                onChange={(e) => setAppointmentData({...appointmentData, notes: e.target.value})}
                                placeholder="Any specific requirements or context for the appointment..."
                            />
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowAppointmentModal(false)}>
                            Cancel
                        </Button>
                        <Button variant="primary" type="submit" disabled={loading}>
                            {loading ? 'Sending...' : 'Send Request'}
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </Container>
    );
};

export default Psychologists;

import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Container, Row, Col, Card, Button, Form, Modal, Alert, Badge } from 'react-bootstrap';
import { requirementsAPI } from '../services/api';

const Requirements = () => {
    const { user } = useAuth();
    const [requirements, setRequirements] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        requiredSpecializations: '',
        location: '',
        availabilityNeeded: 'FULL_TIME'
    });

    useEffect(() => {
        if (user?.role === 'SCHOOL') {
            fetchRequirements();
        }
    }, [user]);

    const fetchRequirements = async () => {
        try {
            const response = await requirementsAPI.getBySchool(user.userId);
            setRequirements(response.data);
        } catch (error) {
            console.error('Error fetching requirements:', error);
            setError('Failed to load requirements');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await requirementsAPI.create({
                ...formData,
                schoolId: user.userId,
                requiredSpecializations: formData.requiredSpecializations.split(',').map(s => s.trim())
            });
            
            setShowForm(false);
            setFormData({
                title: '', description: '', requiredSpecializations: '', location: '', availabilityNeeded: 'FULL_TIME'
            });
            fetchRequirements();
        } catch (error) {
            setError('Failed to create requirement: ' + (error.response?.data?.message || error.message));
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const updateRequirementStatus = async (id, status) => {
        try {
            await requirementsAPI.update(id, { status });
            fetchRequirements();
        } catch (error) {
            setError('Failed to update requirement status');
        }
    };

    if (user?.role !== 'SCHOOL') {
        return (
            <Container>
                <Alert variant="warning">This page is only accessible to schools.</Alert>
            </Container>
        );
    }

    return (
        <Container>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2>Manage Requirements</h2>
                    <p className="text-muted">Post and manage your mental health support needs</p>
                </div>
                <Button onClick={() => setShowForm(true)} variant="primary">
                    + Post New Requirement
                </Button>
            </div>

            {error && <Alert variant="danger">{error}</Alert>}

            {/* Requirements List */}
            <Row>
                {requirements.map(req => (
                    <Col md={6} lg={4} key={req.id} className="mb-3">
                        <Card>
                            <Card.Body>
                                <div className="d-flex justify-content-between align-items-start mb-2">
                                    <Card.Title className="h6">{req.title}</Card.Title>
                                    <Badge bg={req.status === 'OPEN' ? 'success' : 'secondary'}>
                                        {req.status}
                                    </Badge>
                                </div>
                                <Card.Text className="small text-muted">
                                    {req.description}
                                </Card.Text>
                                <div className="mb-2">
                                    <strong>Specializations:</strong>{' '}
                                    <span className="text-muted">
                                        {req.requiredSpecializations?.join(', ') || 'Not specified'}
                                    </span>
                                </div>
                                <div className="mb-2">
                                    <strong>Location:</strong>{' '}
                                    <span className="text-muted">{req.location}</span>
                                </div>
                                <div className="mb-3">
                                    <strong>Availability:</strong>{' '}
                                    <span className="text-muted">{req.availabilityNeeded}</span>
                                </div>
                                <div className="d-flex gap-2">
                                    {req.status === 'OPEN' && (
                                        <Button 
                                            size="sm" 
                                            variant="outline-secondary"
                                            onClick={() => updateRequirementStatus(req.id, 'CLOSED')}
                                        >
                                            Close
                                        </Button>
                                    )}
                                    {req.status === 'CLOSED' && (
                                        <Button 
                                            size="sm" 
                                            variant="outline-success"
                                            onClick={() => updateRequirementStatus(req.id, 'OPEN')}
                                        >
                                            Reopen
                                        </Button>
                                    )}
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

            {requirements.length === 0 && (
                <Card>
                    <Card.Body className="text-center py-5">
                        <h5>No Requirements Posted</h5>
                        <p className="text-muted">Start by posting your first requirement to find psychologists.</p>
                        <Button onClick={() => setShowForm(true)} variant="primary">
                            Post Your First Requirement
                        </Button>
                    </Card.Body>
                </Card>
            )}

            {/* Create Requirement Modal */}
            <Modal show={showForm} onHide={() => setShowForm(false)} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>Post New Requirement</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleSubmit}>
                    <Modal.Body>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Title *</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        required
                                        placeholder="e.g., Child Psychologist Needed"
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Location *</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        required
                                        placeholder="e.g., Delhi, Bangalore"
                                    />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Form.Group className="mb-3">
                            <Form.Label>Description *</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                required
                                placeholder="Describe your specific needs and requirements..."
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Required Specializations *</Form.Label>
                            <Form.Control
                                type="text"
                                name="requiredSpecializations"
                                value={formData.requiredSpecializations}
                                onChange={handleChange}
                                required
                                placeholder="Child Psychology, Counseling, CBT (comma separated)"
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Availability Needed</Form.Label>
                            <Form.Select
                                name="availabilityNeeded"
                                value={formData.availabilityNeeded}
                                onChange={handleChange}
                            >
                                <option value="FULL_TIME">Full Time</option>
                                <option value="PART_TIME">Part Time</option>
                                <option value="FLEXIBLE">Flexible</option>
                            </Form.Select>
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowForm(false)}>
                            Cancel
                        </Button>
                        <Button variant="primary" type="submit" disabled={loading}>
                            {loading ? 'Posting...' : 'Post Requirement'}
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </Container>
    );
};

export default Requirements;

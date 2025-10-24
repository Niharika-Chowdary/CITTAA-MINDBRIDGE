import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Container, Row, Col, Card, Form, Button, Alert, Tabs, Tab } from 'react-bootstrap';

const Register = () => {
    const [activeTab, setActiveTab] = useState('school');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const [schoolData, setSchoolData] = useState({
        email: '',
        password: '',
        institutionName: '',
        address: '',
        city: '',
        state: '',
        contactNumber: '',
        requirements: ''
    });

    const [psychologistData, setPsychologistData] = useState({
        email: '',
        password: '',
        name: '',
        qualifications: '',
        specializations: '',
        experience: '',
        availability: 'FULL_TIME',
        location: '',
        contactNumber: '',
        hourlyRate: '',
        bio: ''
    });

    const { registerSchool, registerPsychologist } = useAuth();
    const navigate = useNavigate();

    const handleSchoolChange = (e) => {
        setSchoolData({
            ...schoolData,
            [e.target.name]: e.target.value
        });
    };

    const handlePsychologistChange = (e) => {
        setPsychologistData({
            ...psychologistData,
            [e.target.name]: e.target.value
        });
    };

    const handleSchoolSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const result = await registerSchool(schoolData);
        
        if (result.success) {
            navigate('/');
        } else {
            setError(result.error);
        }
        setLoading(false);
    };

    const handlePsychologistSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const result = await registerPsychologist({
            ...psychologistData,
            specializations: psychologistData.specializations.split(',').map(s => s.trim()),
            hourlyRate: parseFloat(psychologistData.hourlyRate)
        });
        
        if (result.success) {
            navigate('/');
        } else {
            setError(result.error);
        }
        setLoading(false);
    };

    return (
        <Container>
            <Row className="justify-content-center mt-4">
                <Col md={8} lg={6}>
                    <Card>
                        <Card.Body>
                            <div className="text-center mb-4">
                                <h2>Join CITTAA MindBridge</h2>
                                <p className="text-muted">Create your account</p>
                            </div>

                            {error && <Alert variant="danger">{error}</Alert>}

                            <Tabs
                                activeKey={activeTab}
                                onSelect={(k) => setActiveTab(k)}
                                className="mb-3"
                            >
                                <Tab eventKey="school" title="School Registration">
                                    <Form onSubmit={handleSchoolSubmit}>
                                        <Row>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Institution Name</Form.Label>
                                                    <Form.Control
                                                        type="text"
                                                        name="institutionName"
                                                        value={schoolData.institutionName}
                                                        onChange={handleSchoolChange}
                                                        required
                                                    />
                                                </Form.Group>
                                            </Col>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Email</Form.Label>
                                                    <Form.Control
                                                        type="email"
                                                        name="email"
                                                        value={schoolData.email}
                                                        onChange={handleSchoolChange}
                                                        required
                                                    />
                                                </Form.Group>
                                            </Col>
                                        </Row>

                                        <Row>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Password</Form.Label>
                                                    <Form.Control
                                                        type="password"
                                                        name="password"
                                                        value={schoolData.password}
                                                        onChange={handleSchoolChange}
                                                        required
                                                    />
                                                </Form.Group>
                                            </Col>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Contact Number</Form.Label>
                                                    <Form.Control
                                                        type="text"
                                                        name="contactNumber"
                                                        value={schoolData.contactNumber}
                                                        onChange={handleSchoolChange}
                                                        required
                                                    />
                                                </Form.Group>
                                            </Col>
                                        </Row>

                                        <Form.Group className="mb-3">
                                            <Form.Label>Address</Form.Label>
                                            <Form.Control
                                                type="text"
                                                name="address"
                                                value={schoolData.address}
                                                onChange={handleSchoolChange}
                                                required
                                            />
                                        </Form.Group>

                                        <Row>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>City</Form.Label>
                                                    <Form.Control
                                                        type="text"
                                                        name="city"
                                                        value={schoolData.city}
                                                        onChange={handleSchoolChange}
                                                        required
                                                    />
                                                </Form.Group>
                                            </Col>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>State</Form.Label>
                                                    <Form.Control
                                                        type="text"
                                                        name="state"
                                                        value={schoolData.state}
                                                        onChange={handleSchoolChange}
                                                        required
                                                    />
                                                </Form.Group>
                                            </Col>
                                        </Row>

                                        <Form.Group className="mb-3">
                                            <Form.Label>Requirements/Needs</Form.Label>
                                            <Form.Control
                                                as="textarea"
                                                rows={3}
                                                name="requirements"
                                                value={schoolData.requirements}
                                                onChange={handleSchoolChange}
                                                placeholder="Describe your mental health support needs..."
                                            />
                                        </Form.Group>

                                        <Button 
                                            variant="primary" 
                                            type="submit" 
                                            className="w-100" 
                                            disabled={loading}
                                        >
                                            {loading ? 'Registering...' : 'Register as School'}
                                        </Button>
                                    </Form>
                                </Tab>

                                <Tab eventKey="psychologist" title="Psychologist Registration">
                                    <Form onSubmit={handlePsychologistSubmit}>
                                        <Row>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Full Name</Form.Label>
                                                    <Form.Control
                                                        type="text"
                                                        name="name"
                                                        value={psychologistData.name}
                                                        onChange={handlePsychologistChange}
                                                        required
                                                    />
                                                </Form.Group>
                                            </Col>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Email</Form.Label>
                                                    <Form.Control
                                                        type="email"
                                                        name="email"
                                                        value={psychologistData.email}
                                                        onChange={handlePsychologistChange}
                                                        required
                                                    />
                                                </Form.Group>
                                            </Col>
                                        </Row>

                                        <Row>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Password</Form.Label>
                                                    <Form.Control
                                                        type="password"
                                                        name="password"
                                                        value={psychologistData.password}
                                                        onChange={handlePsychologistChange}
                                                        required
                                                    />
                                                </Form.Group>
                                            </Col>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Contact Number</Form.Label>
                                                    <Form.Control
                                                        type="text"
                                                        name="contactNumber"
                                                        value={psychologistData.contactNumber}
                                                        onChange={handlePsychologistChange}
                                                        required
                                                    />
                                                </Form.Group>
                                            </Col>
                                        </Row>

                                        <Form.Group className="mb-3">
                                            <Form.Label>Qualifications</Form.Label>
                                            <Form.Control
                                                type="text"
                                                name="qualifications"
                                                value={psychologistData.qualifications}
                                                onChange={handlePsychologistChange}
                                                required
                                                placeholder="M.A. Psychology, PhD, etc."
                                            />
                                        </Form.Group>

                                        <Form.Group className="mb-3">
                                            <Form.Label>Specializations</Form.Label>
                                            <Form.Control
                                                type="text"
                                                name="specializations"
                                                value={psychologistData.specializations}
                                                onChange={handlePsychologistChange}
                                                required
                                                placeholder="Child Psychology, Counseling, CBT, etc. (comma separated)"
                                            />
                                        </Form.Group>

                                        <Row>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Experience</Form.Label>
                                                    <Form.Control
                                                        type="text"
                                                        name="experience"
                                                        value={psychologistData.experience}
                                                        onChange={handlePsychologistChange}
                                                        required
                                                        placeholder="5 years"
                                                    />
                                                </Form.Group>
                                            </Col>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Availability</Form.Label>
                                                    <Form.Select
                                                        name="availability"
                                                        value={psychologistData.availability}
                                                        onChange={handlePsychologistChange}
                                                    >
                                                        <option value="FULL_TIME">Full Time</option>
                                                        <option value="PART_TIME">Part Time</option>
                                                        <option value="FLEXIBLE">Flexible</option>
                                                    </Form.Select>
                                                </Form.Group>
                                            </Col>
                                        </Row>

                                        <Row>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Location</Form.Label>
                                                    <Form.Control
                                                        type="text"
                                                        name="location"
                                                        value={psychologistData.location}
                                                        onChange={handlePsychologistChange}
                                                        required
                                                    />
                                                </Form.Group>
                                            </Col>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Hourly Rate (₹)</Form.Label>
                                                    <Form.Control
                                                        type="number"
                                                        name="hourlyRate"
                                                        value={psychologistData.hourlyRate}
                                                        onChange={handlePsychologistChange}
                                                        required
                                                    />
                                                </Form.Group>
                                            </Col>
                                        </Row>

                                        <Form.Group className="mb-3">
                                            <Form.Label>Bio</Form.Label>
                                            <Form.Control
                                                as="textarea"
                                                rows={3}
                                                name="bio"
                                                value={psychologistData.bio}
                                                onChange={handlePsychologistChange}
                                                placeholder="Tell us about your experience and approach..."
                                            />
                                        </Form.Group>

                                        <Button 
                                            variant="primary" 
                                            type="submit" 
                                            className="w-100" 
                                            disabled={loading}
                                        >
                                            {loading ? 'Registering...' : 'Register as Psychologist'}
                                        </Button>
                                    </Form>
                                </Tab>
                            </Tabs>

                            <div className="text-center mt-3">
                                <p>
                                    Already have an account?{' '}
                                    <Link to="/login">Login here</Link>
                                </p>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Register;

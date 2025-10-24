import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { schoolsAPI, psychologistsAPI } from '../services/api';

const Profile = () => {
    const { user } = useAuth();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchProfile();
    }, [user]);

    const fetchProfile = async () => {
        try {
            let response;
            if (user.role === 'SCHOOL') {
                response = await schoolsAPI.getByUserId(user.userId);
            } else {
                response = await psychologistsAPI.getByUserId(user.userId);
            }
            setProfile(response.data);
        } catch (error) {
            console.error('Error fetching profile:', error);
            setError('Failed to load profile');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');
        setSuccess('');

        try {
            if (user.role === 'SCHOOL') {
                await schoolsAPI.update(profile.id, profile);
            } else {
                await psychologistsAPI.update(profile.id, profile);
            }
            setSuccess('Profile updated successfully!');
        } catch (error) {
            setError('Failed to update profile: ' + (error.response?.data?.message || error.message));
        } finally {
            setSaving(false);
        }
    };

    const handleChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });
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

    if (!profile) {
        return (
            <Container>
                <Alert variant="warning">Profile not found.</Alert>
            </Container>
        );
    }

    return (
        <Container>
            <Row className="justify-content-center">
                <Col md={8}>
                    <Card>
                        <Card.Body>
                            <div className="text-center mb-4">
                                <h2>Profile Settings</h2>
                                <p className="text-muted">Manage your account information</p>
                            </div>

                            {error && <Alert variant="danger">{error}</Alert>}
                            {success && <Alert variant="success">{success}</Alert>}

                            <Form onSubmit={handleSubmit}>
                                {user.role === 'SCHOOL' ? (
                                    <>
                                        <Row>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Institution Name</Form.Label>
                                                    <Form.Control
                                                        type="text"
                                                        name="institutionName"
                                                        value={profile.institutionName || ''}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </Form.Group>
                                            </Col>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Email</Form.Label>
                                                    <Form.Control
                                                        type="email"
                                                        value={profile.email || ''}
                                                        disabled
                                                    />
                                                </Form.Group>
                                            </Col>
                                        </Row>

                                        <Form.Group className="mb-3">
                                            <Form.Label>Address</Form.Label>
                                            <Form.Control
                                                type="text"
                                                name="address"
                                                value={profile.address || ''}
                                                onChange={handleChange}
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
                                                        value={profile.city || ''}
                                                        onChange={handleChange}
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
                                                        value={profile.state || ''}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </Form.Group>
                                            </Col>
                                        </Row>

                                        <Form.Group className="mb-3">
                                            <Form.Label>Contact Number</Form.Label>
                                            <Form.Control
                                                type="text"
                                                name="contactNumber"
                                                value={profile.contactNumber || ''}
                                                onChange={handleChange}
                                                required
                                            />
                                        </Form.Group>

                                        <Form.Group className="mb-3">
                                            <Form.Label>Requirements/Needs</Form.Label>
                                            <Form.Control
                                                as="textarea"
                                                rows={3}
                                                name="requirements"
                                                value={profile.requirements || ''}
                                                onChange={handleChange}
                                                placeholder="Describe your mental health support needs..."
                                            />
                                        </Form.Group>
                                    </>
                                ) : (
                                    <>
                                        <Row>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Full Name</Form.Label>
                                                    <Form.Control
                                                        type="text"
                                                        name="name"
                                                        value={profile.name || ''}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </Form.Group>
                                            </Col>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Email</Form.Label>
                                                    <Form.Control
                                                        type="email"
                                                        value={profile.email || ''}
                                                        disabled
                                                    />
                                                </Form.Group>
                                            </Col>
                                        </Row>

                                        <Form.Group className="mb-3">
                                            <Form.Label>Qualifications</Form.Label>
                                            <Form.Control
                                                type="text"
                                                name="qualifications"
                                                value={profile.qualifications || ''}
                                                onChange={handleChange}
                                                required
                                            />
                                        </Form.Group>

                                        <Form.Group className="mb-3">
                                            <Form.Label>Specializations</Form.Label>
                                            <Form.Control
                                                type="text"
                                                name="specializations"
                                                value={Array.isArray(profile.specializations) ? profile.specializations.join(', ') : ''}
                                                onChange={(e) => setProfile({
                                                    ...profile,
                                                    specializations: e.target.value.split(',').map(s => s.trim())
                                                })}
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
                                                        value={profile.experience || ''}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </Form.Group>
                                            </Col>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Availability</Form.Label>
                                                    <Form.Select
                                                        name="availability"
                                                        value={profile.availability || 'FULL_TIME'}
                                                        onChange={handleChange}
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
                                                        value={profile.location || ''}
                                                        onChange={handleChange}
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
                                                        value={profile.hourlyRate || ''}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </Form.Group>
                                            </Col>
                                        </Row>

                                        <Form.Group className="mb-3">
                                            <Form.Label>Contact Number</Form.Label>
                                            <Form.Control
                                                type="text"
                                                name="contactNumber"
                                                value={profile.contactNumber || ''}
                                                onChange={handleChange}
                                                required
                                            />
                                        </Form.Group>

                                        <Form.Group className="mb-3">
                                            <Form.Label>Bio</Form.Label>
                                            <Form.Control
                                                as="textarea"
                                                rows={4}
                                                name="bio"
                                                value={profile.bio || ''}
                                                onChange={handleChange}
                                                placeholder="Tell us about your experience and approach..."
                                            />
                                        </Form.Group>
                                    </>
                                )}

                                <div className="d-grid">
                                    <Button 
                                        variant="primary" 
                                        type="submit" 
                                        size="lg"
                                        disabled={saving}
                                    >
                                        {saving ? 'Saving...' : 'Update Profile'}
                                    </Button>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Profile;

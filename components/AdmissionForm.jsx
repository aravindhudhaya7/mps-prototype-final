'use client';

import { useEffect, useState } from 'react';
import { GRADE_OPTIONS } from '@/lib/constants';

const INITIAL_FORM = {
  studentName: '',
  parentName: '',
  gradeApplying: '',
  studentDob: '',
  parentPhone: '',
  parentEmail: '',
  residentialArea: '',
};

export default function AdmissionForm({
  idPrefix = 'hero',
  resetKey = 0,
  variant = 'default',
}) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [dobInputType, setDobInputType] = useState('text');
  const [validated, setValidated] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (resetKey > 0) {
      setFeedback('');
      setValidated(false);
    }
  }, [resetKey]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      setValidated(true);
      return;
    }

    setSubmitting(true);
    const student = formData.studentName.trim();
    const grade = formData.gradeApplying;

    setFeedback(
      `Thank you! 2027-28 admission enquiry for ${student} (${grade}) is confirmed. Our Mangadu Admissions Counselor will reach out shortly.`
    );
    setFormData(INITIAL_FORM);
    setDobInputType('text');
    setValidated(false);
    setSubmitting(false);
  };

  const isDrawer = variant === 'drawer';

  return (
    <>
      <form
        id={`${idPrefix}AdmissionForm`}
        className={`enquiry-form${validated ? ' was-validated' : ''}`}
        noValidate
        onSubmit={handleSubmit}
      >
        <div className="row g-2">
          <div className="col-12">
            <input
              type="text"
              className="form-control"
              id={`${idPrefix}StudentName`}
              name="studentName"
              placeholder="Student Full Name *"
              value={formData.studentName}
              onChange={handleChange}
              required
            />
          </div>

          {isDrawer ? (
            <>
              <div className="col-12">
                <select
                  className="form-select"
                  id={`${idPrefix}GradeApplying`}
                  name="gradeApplying"
                  value={formData.gradeApplying}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>
                    Grade Applying For *
                  </option>
                  {GRADE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-12">
                <input
                  type="text"
                  className="form-control"
                  id={`${idPrefix}ParentName`}
                  name="parentName"
                  placeholder="Father's / Guardian's Name *"
                  value={formData.parentName}
                  onChange={handleChange}
                  required
                />
              </div>
            </>
          ) : (
            <>
              <div className="col-12">
                <input
                  type="text"
                  className="form-control"
                  id={`${idPrefix}ParentName`}
                  name="parentName"
                  placeholder="Parent / Guardian Name *"
                  value={formData.parentName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-sm-6">
                <select
                  className="form-select"
                  id={`${idPrefix}GradeApplying`}
                  name="gradeApplying"
                  value={formData.gradeApplying}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>
                    Grade Applying For *
                  </option>
                  {GRADE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          <div className="col-sm-6">
            <input
              type={dobInputType}
              onFocus={() => setDobInputType('date')}
              onBlur={() => {
                if (!formData.studentDob) setDobInputType('text');
              }}
              className="form-control"
              id={`${idPrefix}StudentDob`}
              name="studentDob"
              placeholder="Date of Birth *"
              value={formData.studentDob}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-sm-6">
            <input
              type="tel"
              className="form-control"
              id={`${idPrefix}ParentPhone`}
              name="parentPhone"
              placeholder="Mobile Number *"
              pattern="[0-9+\s-]{10,15}"
              value={formData.parentPhone}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-sm-6">
            <input
              type="email"
              className="form-control"
              id={`${idPrefix}ParentEmail`}
              name="parentEmail"
              placeholder="Email Address *"
              value={formData.parentEmail}
              onChange={handleChange}
              required
            />
          </div>
          <div className={isDrawer ? 'col-sm-6' : 'col-12'}>
            <input
              type="text"
              className="form-control"
              id={`${idPrefix}ResidentialArea`}
              name="residentialArea"
              placeholder={
                isDrawer
                  ? 'Residential Area'
                  : 'Residential Area (Mangadu, Porur, Poonamallee, Kundrathur)'
              }
              value={formData.residentialArea}
              onChange={handleChange}
            />
          </div>
          <div className="col-12 mt-3">
            {isDrawer ? (
              <button
                type="submit"
                id={`${idPrefix}EnquirySubmitBtn`}
                className="btn-enquiry-submit"
                disabled={submitting}
              >
                <span>{submitting ? 'SUBMITTING...' : 'SUBMIT ENQUIRY'}</span>
                <i
                  className={
                    submitting
                      ? 'fa-solid fa-spinner fa-spin'
                      : 'fa-solid fa-arrow-right'
                  }
                />
              </button>
            ) : (
              <button
                type="submit"
                className="btn btn-mps-navy w-100 py-2.5 rounded-3"
                disabled={submitting}
              >
                SUBMIT ADMISSION ENQUIRY{' '}
                <i className="fa-solid fa-paper-plane ms-2 text-warning" />
              </button>
            )}
          </div>
        </div>
      </form>

      {feedback && (
        <div
          id={`${idPrefix}EnquiryFeedbackBox`}
          className="alert alert-success mt-3 mb-0 py-2 px-3 small rounded-3"
          role="alert"
        >
          <i className="fa-solid fa-circle-check me-1" />
          <span>{feedback}</span>
        </div>
      )}
    </>
  );
}

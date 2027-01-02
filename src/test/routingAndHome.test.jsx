import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import React from 'react';
import axios from 'axios';
import App from '../App';

class MockEventSource {
  constructor() {
    this.onmessage = null;
    this.onerror = null;
  }
  addEventListener() {}
  removeEventListener() {}
  close() {}
}
globalThis.EventSource = MockEventSource;

describe('Tronix365 Routes & Careers Homepage', () => {
  it('renders careers homepage at / with headline, department filters, and shop link', () => {
    window.history.pushState({}, '', '/');
    render(<App />);
    expect(screen.getByRole('heading', { name: /Build the Future with Tronix365/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Engineering' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Hardware & Prototyping' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Commercial' })).toBeInTheDocument();

    const shopLinks = screen.getAllByRole('link', { name: /shop/i });
    expect(shopLinks.some((a) => a.getAttribute('href')?.includes('/e-commerse/'))).toBe(true);
  });

  it('filters career roles when a department button is clicked', () => {
    window.history.pushState({}, '', '/');
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Commercial' }));
    expect(screen.getByText('Sales Executive')).toBeInTheDocument();
    expect(screen.getByText('Marketing Executive')).toBeInTheDocument();
    expect(screen.queryByText('Robotics Engineer')).not.toBeInTheDocument();
  });

  it('opens job description popup when a job is clicked and closes on Escape or Close button', () => {
    window.history.pushState({}, '', '/');
    render(<App />);
    const roleTrigger = screen.getByRole('button', { name: 'Robotics Engineer' });
    fireEvent.click(roleTrigger);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Key Responsibilities/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Qualifications & Background/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Close job description/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('redirects /intership to /internship', () => {
    window.history.pushState({}, '', '/intership');
    render(<App />);
    expect(window.location.pathname).toBe('/internship');
    expect(screen.getByRole('heading', { name: /Embedded & IoT Internship/i })).toBeInTheDocument();
  });

  it('renders alternate store route at /ecoomerse', () => {
    window.history.pushState({}, '', '/ecoomerse');
    render(<App />);
    const storeLink = screen.getByRole('link', { name: /Open Tronix365 Store/i });
    expect(storeLink.getAttribute('href')).toContain('/e-commerse/');
  });

  it('renders application page at /apply with role selector and submits cleanly', async () => {
    const postSpy = vi.spyOn(axios, 'post').mockResolvedValueOnce({
      data: {
        id: 42,
        role_id: 'robotics-engineer',
        role_title: 'Robotics Engineer',
        status: 'received',
      },
    });

    window.history.pushState({}, '', '/apply?role=robotics-engineer');
    render(<App />);
    expect(screen.getByRole('heading', { name: /Apply to Tronix365/i })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Sneha Deshmukh' } });
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'sneha@example.com' } });
    fireEvent.change(screen.getByLabelText(/Phone/i), { target: { value: '+91 9823044556' } });
    fireEvent.change(screen.getByLabelText(/Education/i), { target: { value: 'B.Tech E&TC' } });

    const fileInput = screen.getByLabelText(/Resume/i);
    const pdfFile = new File(['%PDF-1.4'], 'cv.pdf', { type: 'application/pdf' });
    fireEvent.change(fileInput, { target: { files: [pdfFile] } });

    fireEvent.submit(screen.getByRole('button', { name: /Submit Application/i }).closest('form'));

    await waitFor(() => {
      expect(screen.getByText(/Thank you for applying for Robotics Engineer/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/#42/)).toBeInTheDocument();
    postSpy.mockRestore();
  });

  it('preserves /success and /failure payment routes', () => {
    window.history.pushState({}, '', '/success');
    const { unmount } = render(<App />);
    expect(screen.getByText(/Registration Successful/i)).toBeInTheDocument();
    unmount();

    window.history.pushState({}, '', '/failure');
    render(<App />);
    expect(screen.getByText(/Payment Failed/i)).toBeInTheDocument();
  });
});

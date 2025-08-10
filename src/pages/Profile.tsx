import React, { useState, useEffect } from 'react';
import { db, auth } from '../services/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

interface SupportTicket {
  id: string;
  issue: string;
  message: string;
  timestamp: { seconds: number };
}

interface Booking {
  id: string;
  name: string;
  date: string;
  timestamp: { seconds: number };
}

interface Contact {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: { seconds: number };
}

const Profile: React.FC = () => {
  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const user = auth.currentUser;

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchData = async () => {
      try {
        // Fetch support tickets
        const ticketsQuery = query(collection(db, 'supportTickets'), where('userId', '==', user.uid));
        const ticketsSnapshot = await getDocs(ticketsQuery);
        setSupportTickets(ticketsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as SupportTicket)));

        // Fetch bookings
        const bookingsQuery = query(collection(db, 'bookings'), where('userId', '==', user.uid));
        const bookingsSnapshot = await getDocs(bookingsQuery);
        setBookings(bookingsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Booking)));

        // Fetch contacts
        const contactsQuery = query(collection(db, 'contacts'), where('userId', '==', user.uid));
        const contactsSnapshot = await getDocs(contactsQuery);
        setContacts(contactsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Contact)));
      } catch (err: any) {
        setError(err.message);
      }
    };

    fetchData();
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Your Profile</h1>
      <p className="mb-4">Welcome, {user.email}</p>
      {error && <p className="text-red-500 mb-4">{error}</p>}

      <h2 className="text-2xl font-semibold mb-2">Support Tickets</h2>
      {supportTickets.length === 0 ? (
        <p className="mb-4">No support tickets found.</p>
      ) : (
        <ul className="mb-6 list-disc pl-6">
          {supportTickets.map(ticket => (
            <li key={ticket.id} className="mb-2">
              <strong>{ticket.issue}</strong>: {ticket.message} (Submitted: {new Date(ticket.timestamp.seconds * 1000).toLocaleString()})
            </li>
          ))}
        </ul>
      )}

      <h2 className="text-2xl font-semibold mb-2">Bookings</h2>
      {bookings.length === 0 ? (
        <p className="mb-4">No bookings found.</p>
      ) : (
        <ul className="mb-6 list-disc pl-6">
          {bookings.map(booking => (
            <li key={booking.id} className="mb-2">
              <strong>{booking.name}</strong> - Date: {booking.date} (Submitted: {new Date(booking.timestamp.seconds * 1000).toLocaleString()})
            </li>
          ))}
        </ul>
      )}

      <h2 className="text-2xl font-semibold mb-2">Contact Messages</h2>
      {contacts.length === 0 ? (
        <p className="mb-4">No contact messages found.</p>
      ) : (
        <ul className="mb-6 list-disc pl-6">
          {contacts.map(contact => (
            <li key={contact.id} className="mb-2">
              <strong>{contact.name}</strong> ({contact.email}): {contact.message} (Submitted: {new Date(contact.timestamp.seconds * 1000).toLocaleString()})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Profile;
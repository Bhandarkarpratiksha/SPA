import {
  Form,
  redirect,
  useActionData,
  useNavigation,
} from 'react-router-dom';
import classes from './EventForm.module.css'

function EventForm({ method, event }) {
  const actionData = useActionData();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';

  return (
    <Form method={method} className={classes.form}>
      {actionData?.message && <p role="alert">{actionData.message}</p>}
      <p>
        <label className={classes.label} htmlFor="title">Title</label>
        <input id="title" name="title" className={classes.input} required defaultValue={event?.title} />
        {actionData?.errors?.title && <span>{actionData.errors.title}</span>}
      </p>
      <p>
        <label htmlFor="image" className={classes.label}>Image URL</label>
        <input
          id="image"
          name="image"
          type="url"
          required
          className={classes.input}
          defaultValue={event?.image}
        />
        {actionData?.errors?.image && <span>{actionData.errors.image}</span>}
      </p>
      <p>
        <label htmlFor="date" className={classes.label}>Date</label>
        <input
          id="date"
          name="date"
          type="date"
          required
          className={classes.input}
          defaultValue={event?.date}
        />
        {actionData?.errors?.date && <span>{actionData.errors.date}</span>}
      </p>
      <p>
        <label htmlFor="description" className={classes.label}>Description</label>
        <textarea
          id="description"
          name="description"
          required
          rows="5"
          className={classes.input}
          defaultValue={event?.description}
        />
        {actionData?.errors?.description && (
          <span>{actionData.errors.description}</span>
        )}
      </p>
      <button disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : 'Save'}
      </button>
    </Form>
  );
}

export default EventForm;

export async function action({ request, params }) {
  const formData = await request.formData();
  const eventData = Object.fromEntries(formData);
  const isEditing = request.method === 'PATCH';
  const url = isEditing
    ? `http://localhost:8080/events/${params.eventId}`
    : 'http://localhost:8080/events';

  const response = await fetch(url, {
    method: request.method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(eventData),
  });
  const responseData = await response.json();

  if (response.status === 422) {
    return responseData;
  }

  if (!response.ok) {
    throw new Response(JSON.stringify(responseData), {
      status: response.status,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return redirect('/events');
}

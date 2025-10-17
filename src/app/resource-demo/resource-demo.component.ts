import { Component, resource, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-resource-demo',
  imports: [FormsModule],
  templateUrl: './resource-demo.component.html',
  styleUrl: './resource-demo.component.css'
})
export class ResourceDemoComponent {
 // Make a signal named "username" that holds the GitHub handle we will load
username = signal("angular");

// Make a resource named "user" that tracks loading, error, and value
user = resource({
  // Tell the resource to re-run whenever username() changes
  request: () => ({ user: this.username() }),

  // Define how to load the data from the network (async function)
  loader: async ({ request }) => {
    // Ask GitHub for user info using the current username
    const res = await fetch(`https://api.github.com/users/${request.user}`);
    // If the server says it failed (not OK), throw an error to be caught by the resource
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    // Otherwise, return the JSON body; this becomes user.value()
    return res.json();
  },
});

// Helper to turn any error shape into a readable message for the template
getErrorMessage(err: unknown): string {
  if (err && typeof err === 'object' && 'message' in err && typeof (err as any).message === 'string') {
    return (err as any).message as string;
  }
  return String(err ?? 'Unknown error');
}
}

export default function DashboardClient({ user }) {
    return (
      <div style={{ padding: '20px' }}>
        <h1>Bienvenue sur votre tableau de bord Client, {user.email} !</h1>
        <p>Vous pouvez consulter vos réservations et vos voitures préférées ici.</p>
      </div>
    );
  }
  
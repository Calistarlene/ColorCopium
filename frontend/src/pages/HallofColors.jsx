import Layout from '../components/Layout.jsx';

export default function HallOfColors(){
    return (
        <Layout navVariant="sidebar">
            <div className="p-8">
                <h1 className='text-3xl font-bold text(--text-primary) tracking-tight'>
                    Page 2: Hall of Colors
                </h1>
            </div>
        </Layout>
    );
}
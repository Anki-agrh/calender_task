import Calendar from './components/Calendar';

function App() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-[#f3f5f8]">
      <div className="fixed top-0 left-0 w-[35%] h-[35%] bg-[#a8c7ff]/20 rounded-full blur-[120px] opacity-60 -z-10" />
      <div className="fixed bottom-0 right-0 w-[30%] h-[30%] bg-[#86b0ff]/15 rounded-full blur-[120px] opacity-50 -z-10" />
      <Calendar />
    </div>
  );
}

export default App;
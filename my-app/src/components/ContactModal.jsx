export default function ContactModal({ close }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[100]">
      
      <div className="bg-white w-full 
                      max-w-sm sm:max-w-md 
                      p-4 sm:p-6 
                      rounded-lg shadow-lg relative 
                      overflow-y-auto max-h-[80vh]">

        {/* Title */}
        <h2 className="text-xl sm:text-2xl font-bold text-teal-700 mb-4 text-center">
          Book Now
        </h2>

        {/* Form */}
        <div className="space-y-3 sm:space-y-4">

          <div>
            <label className="text-sm font-semibold">First Name</label>
            <input
              type="text"
              className="bg-slate-300 w-full p-2 rounded-md focus:ring focus:ring-teal-300"
            />
          </div>

          <div>
            <label className="text-sm font-semibold">Last Name</label>
            <input
              type="text"
              className="bg-slate-300 w-full p-2 rounded-md focus:ring focus:ring-teal-300"
            />
          </div>

          <div>
            <label className="text-sm font-semibold">Your Email</label>
            <input
              type="email"
              className="bg-slate-300 w-full p-2 rounded-md focus:ring focus:ring-teal-300"
            />
          </div>

          <div>
            <label className="text-sm font-semibold">Phone Number</label>
            <input
              type="number"
              className="bg-slate-300 w-full p-2 rounded-md focus:ring focus:ring-teal-300"
            />
          </div>

          {/* Buttons (always left & right) */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 rounded-md">
              Book Appointment
            </button>

            <button
              onClick={close}
              className="bg-teal-700 hover:bg-teal-600 text-white font-semibold py-2 rounded-md"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

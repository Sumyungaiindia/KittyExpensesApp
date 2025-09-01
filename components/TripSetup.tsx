
import React, { useState } from 'react';
import { CatIcon, PlusIcon, TrashIcon, ArrowRightIcon } from './Icons';

interface TripSetupProps {
  onSetup: (name: string, members: string[], contribution: number) => void;
}

const TripSetup: React.FC<TripSetupProps> = ({ onSetup }) => {
  const [tripName, setTripName] = useState('');
  const [members, setMembers] = useState(['']);
  const [contribution, setContribution] = useState('');

  const handleMemberChange = (index: number, value: string) => {
    const newMembers = [...members];
    newMembers[index] = value;
    setMembers(newMembers);
  };

  const addMember = () => {
    setMembers([...members, '']);
  };

  const removeMember = (index: number) => {
    if (members.length > 1) {
      const newMembers = members.filter((_, i) => i !== index);
      setMembers(newMembers);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validMembers = members.map(m => m.trim()).filter(m => m.length > 0);
    if (tripName && validMembers.length > 0 && parseFloat(contribution) > 0) {
      onSetup(tripName, validMembers, parseFloat(contribution));
    } else {
        alert("Please fill in all fields correctly.")
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-lg">
        <div className="flex flex-col items-center mb-6">
          <CatIcon className="w-12 h-12 text-primary mb-2" />
          <h1 className="text-3xl font-bold text-gray-800">Start a New Trip</h1>
          <p className="text-gray-500 mt-1">Let's set up your shared kitty!</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="tripName" className="block text-sm font-medium text-gray-700">
              Trip Name
            </label>
            <input
              type="text"
              id="tripName"
              value={tripName}
              onChange={(e) => setTripName(e.target.value)}
              placeholder="e.g., Weekend in the Mountains"
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Who's Coming?
            </label>
            {members.map((member, index) => (
              <div key={index} className="flex items-center gap-2 mt-2">
                <input
                  type="text"
                  value={member}
                  onChange={(e) => handleMemberChange(index, e.target.value)}
                  placeholder={`Friend ${index + 1}'s Name`}
                  className="block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                  required
                />
                <button
                  type="button"
                  onClick={() => removeMember(index)}
                  className="p-2 text-gray-400 hover:text-red-500 disabled:opacity-50 disabled:hover:text-gray-400"
                  disabled={members.length <= 1}
                >
                  <TrashIcon className="w-5 h-5" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addMember}
              className="mt-2 flex items-center gap-2 text-sm font-medium text-primary hover:text-blue-700"
            >
              <PlusIcon className="w-4 h-4" /> Add Another Person
            </button>
          </div>

          <div>
            <label htmlFor="contribution" className="block text-sm font-medium text-gray-700">
              Contribution per Person ($)
            </label>
            <input
              type="number"
              id="contribution"
              value={contribution}
              onChange={(e) => setContribution(e.target.value)}
              placeholder="e.g., 200"
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
              required
              min="0.01"
              step="0.01"
            />
          </div>

          <button
            type="submit"
            className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-transform transform hover:scale-105"
          >
            Start Trip <ArrowRightIcon className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default TripSetup;

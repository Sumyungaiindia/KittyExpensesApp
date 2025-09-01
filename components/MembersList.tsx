
import React from 'react';
import { Member } from '../types';
import { UserCircleIcon } from './Icons';

interface MembersListProps {
  members: Member[];
  contribution: number;
}

const MembersList: React.FC<MembersListProps> = ({ members, contribution }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg h-full">
      <h3 className="text-lg font-bold text-text-primary mb-4">Trip Members</h3>
      <div className="space-y-3">
        {members.map((member) => (
          <div key={member.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <UserCircleIcon className="w-8 h-8 text-gray-400" />
              <span className="font-medium text-text-primary">{member.name}</span>
            </div>
            <span className="text-sm font-semibold text-secondary">+${contribution.toFixed(2)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MembersList;

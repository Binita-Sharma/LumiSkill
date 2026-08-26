export const subjectsByBoardAndClass = {
  CBSE: {
    6: ['Mathematics', 'Science', 'English', 'Hindi', 'Social Science'],
    7: ['Mathematics', 'Science', 'English', 'Hindi', 'Social Science'],
    8: ['Mathematics', 'Science', 'English', 'Hindi', 'Social Science'],
    9: ['Mathematics', 'Science', 'English', 'Hindi', 'Social Science', 'Computer Applications'],
    10: ['Mathematics', 'Science', 'English', 'Hindi', 'Social Science', 'Computer Applications'],
  },
  ICSE: {
    6: ['Mathematics', 'Science', 'English', 'Second Language', 'History & Civics', 'Geography', 'Computer Studies'],
    7: ['Mathematics', 'Science', 'English', 'Second Language', 'History & Civics', 'Geography', 'Computer Studies'],
    8: ['Mathematics', 'Science', 'English', 'Second Language', 'History & Civics', 'Geography', 'Computer Studies'],
    9: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Second Language', 'History & Civics', 'Geography', 'Computer Applications'],
    10: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Second Language', 'History & Civics', 'Geography', 'Computer Applications'],
  },
}

export function getSubjectsFor(board, studentClass) {
  const classNum = parseInt(studentClass)
  return subjectsByBoardAndClass[board]?.[classNum] || []
}
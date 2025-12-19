interface Review {
  teacher: string;
  comment: string;
}

interface TeachersProps {
  teachers?: Review[];
}

const defaultTeachers: Review[] = [
  {
    teacher: "Ana Rodríguez",
    comment: "Maria es una estudiante dedicada y aprende muy rápido.",
  },
  {
    teacher: "Luis Martínez",
    comment: "Siempre participa y hace preguntas importantes.",
  },
  {
    teacher: "María Gómez",
    comment: "Tiene gran potencial en desarrollo web y es muy constante.",
  },
];

export default function Teachers({
  teachers = defaultTeachers,
}: TeachersProps) {
  return (
    <section id="teachers" className="p-9 ">
      <h2 className="text-2xl font-bold mb-9">Reviews from my Teachers</h2>

      <div className="flex flex-wrap gap-4">
        {teachers.map((review: Review, index: number) => (
          <div key={index} className="mt-8 p-6 bg-white rounded shadow">
            <p className="font-bold">{review.teacher}</p>
            <p className="text-sm mt-2">{review.comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

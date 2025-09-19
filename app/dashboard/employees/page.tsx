import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable } from '@/components/ui/data-table';
import { setTimeout } from 'timers/promises';
import { employees } from './employees';
import { columns } from './columns';

const EmployeesPage = async () => {
  await setTimeout(2000);

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Employees</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable data={employees} columns={columns} />
        </CardContent>
      </Card>
    </div>
  );
};

export default EmployeesPage;

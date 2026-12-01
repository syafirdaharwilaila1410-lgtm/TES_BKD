<?php

namespace App\Http\Controllers\Api;

use App\Http\Resources\EmployeeResource;
use App\Http\Controllers\Controller;
use App\Models\Employee;
use Illuminate\Http\Request;
class EmployeeController extends Controller
{
    // Menampilkan semua pegawai
    public function index()
    {
        return EmployeeResource::collection(Employee::all());
    }

    // Menambahkan pegawai
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'email' => 'required|email|unique:employees',
            'position' => 'nullable',
            'phone' => 'nullable'
        ]);

        $employee = Employee::create($request->all());

        return new EmployeeResource($employee);
    }

    // Menampilkan satu pegawai
    public function show(string $id)
    {
        return new EmployeeResource(Employee::findOrFail($id));
    }

    // Mengubah data pegawai
    public function update(Request $request, string $id)
    {
        $employee = Employee::findOrFail($id);

        $request->validate([
            'name' => 'sometimes|required',
            'email' => 'sometimes|required|email|unique:employees,email,' . $id,
            'position' => 'nullable',
            'phone' => 'nullable'
        ]);

        $employee->update($request->all());

        return new EmployeeResource($employee);
    }

    // Menghapus pegawai
    public function destroy(string $id)
    {
        $employee = Employee::findOrFail($id);
        $employee->delete();

        return response()->json([
            'message' => 'Data pegawai berhasil dihapus'
        ]);
    }
}

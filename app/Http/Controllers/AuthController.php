<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

use Illuminate\Validation\Rule as ValidationRule;

class AuthController extends Controller
{


    public function index(Request $request)
    {
        return $request->user();
    }

    public function register(Request $request)
    {
        try {
            $user = $request->validate([
                'username' => ['required', 'string', 'min:3', 'max:200'],
                'phone' => ['required', 'regex:/^(09)[0-9]{7,11}$/'],
                'email' => [
                    'required',
                    'email',
                    'unique:users,email',
                    'regex:/^.+@.+\..+$/',
                    'max:255'
                ],
                'password' => ['required', 'min:6', 'max:100'],
            ]);
        } catch (ValidationException $th) {
            return response()->json([
                'response' => 'error',
                'errors' => $th->errors()
            ], 422);
        }

        $state = User::create([
            'name' => $user['username'],
            'phone' => $user['phone'],
            'email' => $user['email'],
            'password' => bcrypt($user['password'])
        ]);
        if ($state) {
            return response()->json(['response' => 'success']);
        } else return response()->json(['response' => 'Error Something Wrong']);
    }

    public function login(Request $request)
    {
        try {
            $credentials = $request->validate([
                'email' => ['required', 'email', 'max:255'],
                'password' => ['required', 'min:6', 'max:100'],
            ]);
        } catch (ValidationException $th) {
            return response()->json([
                'response' => 'error',
                'errors' => $th->errors()
            ], 422);
        }

        if (auth()->attempt($credentials)) {
            /** @var \App\Models\User $user */ 
            $user = auth()->user();
            $token = $user->createToken('auth')->plainTextToken;
            return response()->json([
                'response' => 'success',
                'user' => ['name' => $user['name'], 'email' => $user['email'], 'phone' => $user['phone']],
                'token' => $token
            ]);
        } else return response(['errors' => 'The provided credentials do not match our records.']);
    }

    public function logout(Request $request)
    {
        // Revoke all tokens...
        // $request->user()->tokens()->delete();

        // Revoke the token that was used to authenticate the current request...
        $request->user()->currentAccessToken()->delete();

        return response()->json(['response' => 'logout']);
    }
}

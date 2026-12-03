<?php

namespace App\Http\Controllers;

use App\Http\Requests\BoardMemberRequest;
use App\Models\BoardMember;
use Inertia\Inertia;

class BoardMemberController extends Controller
{
    public function index()
    {
        return Inertia::render('BoardMembers/Index', [
            'members' => BoardMember::ordered()->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('BoardMembers/Create', [
            'nextOrder' => (int) BoardMember::max('sort_order') + 1,
        ]);
    }

    public function store(BoardMemberRequest $request)
    {
        BoardMember::create($request->validated());

        return redirect()->route('board-members.index')->with('success', "Aʼzo qoʻshildi");
    }

    public function edit(BoardMember $board_member)
    {
        return Inertia::render('BoardMembers/Edit', [
            'member' => $board_member->withAllTranslations(),
        ]);
    }

    public function update(BoardMemberRequest $request, BoardMember $board_member)
    {
        $board_member->update($request->validated());

        return redirect()->route('board-members.index')->with('success', "Oʻzgarishlar saqlandi");
    }

    public function destroy(BoardMember $board_member)
    {
        $board_member->delete();

        return redirect()->route('board-members.index');
    }
}
